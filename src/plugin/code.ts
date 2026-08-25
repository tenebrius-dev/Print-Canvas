function getFoldPositions(preset: string | null, spreadName: string, wMm: number, dpi: number): number[] {
  if (!preset) return [];
  const isFront = spreadName === 'Front';
  const pxPerMm = dpi / 25.4;
  
  if (preset === 'BOOKLET_HALF') {
    return [(wMm / 2) * pxPerMm];
  }
  if (preset === 'BOOKLET_TRI') {
    // 3 panels. Inner panel is 3mm shorter so it folds inside without buckling.
    // wMm = 2*X + (X-3) = 3X - 3 => X = (wMm + 3) / 3
    const panel = (wMm + 3) / 3;
    const inner = panel - 3;
    const foldsMm = isFront ? [inner, inner + panel] : [panel, panel * 2];
    return foldsMm.map(mm => mm * pxPerMm);
  }
  if (preset === 'BOOKLET_Z') {
    // 3 equal panels
    const panel = wMm / 3;
    return [panel * pxPerMm, panel * 2 * pxPerMm];
  }
  if (preset === 'BOOKLET_WINDOW') {
    // 2 outer panels fold into the center. They are slightly less than 1/4 width to not overlap.
    const outer = (wMm / 4) - 0.5;
    return [outer * pxPerMm, (wMm - outer) * pxPerMm];
  }
  if (preset === 'BOOKLET_ROLL') {
    // 4 panels wrapping into each other. Each inner panel needs to be slightly shorter.
    const p1 = (wMm / 4) - 2.25;
    const p2 = (wMm / 4) - 1.25;
    const p3 = (wMm / 4) + 1.75;
    const foldsMm = isFront ? [p1, p1 + p2, p1 + p2 + p3] : [p3, p3 * 2, (p3 * 2) + p2];
    return foldsMm.map(mm => mm * pxPerMm);
  }
  return [];
}



figma.showUI(__html__, { themeColors: true, width: 300, height: 640 });

import type { UIMessage } from '../types/messages';

figma.ui.onmessage = (msg: UIMessage) => {
  if (msg.type === 'create-frame') {
    const { preset, bookletType, baseName, bleedStr, bleedPx, bleedTopPx, bleedBottomPx, bleedInsidePx, bleedOutsidePx, marginPx, marginTopPx, marginBottomPx, marginInsidePx, marginOutsidePx, marginFoldPx, isNet, pagesCount, pagesDirection, pagesGap, facingPages, firstPageSingle } = msg.payload;

    const pageWidth = Math.round(msg.payload.pageWidth);
    const pageHeight = Math.round(msg.payload.pageHeight);

    const bTopRaw = typeof bleedTopPx === 'number' ? bleedTopPx : bleedPx;
    const bBottomRaw = typeof bleedBottomPx === 'number' ? bleedBottomPx : bleedPx;
    const bInsideRaw = typeof bleedInsidePx === 'number' ? bleedInsidePx : (facingPages ? 0 : bleedPx);
    const bOutsideRaw = typeof bleedOutsidePx === 'number' ? bleedOutsidePx : bleedPx;

    const totalH = isNet ? pageHeight : Math.round(msg.payload.pageHeight + bTopRaw + bBottomRaw);
    const diffY = totalH - pageHeight;
    const bTop = isNet ? 0 : (bTopRaw === bBottomRaw ? diffY / 2 : Math.round(bTopRaw));
    const bBottom = isNet ? 0 : diffY - bTop;

    const singleOuterW = isNet ? pageWidth : Math.round(msg.payload.pageWidth + bInsideRaw + bOutsideRaw);
    const diffX = singleOuterW - pageWidth;
    const bInside = isNet ? 0 : (bInsideRaw === bOutsideRaw ? diffX / 2 : Math.round(bInsideRaw));
    const bOutside = isNet ? 0 : diffX - bInside;

    const mTop = Math.round(typeof marginTopPx === 'number' ? marginTopPx : marginPx);
    const mBottom = Math.round(typeof marginBottomPx === 'number' ? marginBottomPx : marginPx);
    const mInside = Math.round(typeof marginInsidePx === 'number' ? marginInsidePx : marginPx);
    const mOutside = Math.round(typeof marginOutsidePx === 'number' ? marginOutsidePx : marginPx);
    const foldMarginPx = Math.round(typeof marginFoldPx === 'number' ? marginFoldPx : mInside);

    const frames: FrameNode[] = [];

    let startX = 0;
    let startY = 0;
    const allNodes = figma.currentPage.children;
    if (allNodes.length > 0) {
      let maxX = -Infinity;
      let targetY = 0;
      for (const node of allNodes) {
        if (node.x + node.width > maxX) {
          maxX = node.x + node.width;
          targetY = node.y;
        }
      }
      if (maxX !== -Infinity) {
        startX = maxX + 100;
        startY = targetY;
      }
    }

    let cursorX = startX;
    let cursorY = startY;

    type PageDef = { number: number, side: 'left' | 'right' | 'center' };
    type SpreadDef = { name: string, pages: PageDef[] };

    const spreads: SpreadDef[] = [];

    const effectiveBookletType = bookletType || (preset && preset.startsWith('BOOKLET') ? preset : null);
    const isBookletPreset = !!effectiveBookletType;

    if (isBookletPreset && facingPages) {
      spreads.push({ name: 'Front', pages: [{ number: 1, side: 'center' }] });
      spreads.push({ name: 'Back', pages: [{ number: 2, side: 'center' }] });
    } else if (!facingPages) {
      for (let i = 0; i < pagesCount; i++) {
        spreads.push({ 
          name: pagesCount > 1 ? `Page ${i + 1}` : `Page 1`, 
          pages: [{ number: i + 1, side: 'center' }] 
        });
      }
    } else {
      let i = 0;
      if (firstPageSingle) {
        spreads.push({ name: `Page 1`, pages: [{ number: 1, side: 'right' }] });
        i = 1;
      }
      while (i < pagesCount) {
        if (i + 1 < pagesCount) {
          spreads.push({ name: `Page ${i + 1}-${i + 2}`, pages: [{ number: i + 1, side: 'left' }, { number: i + 2, side: 'right' }] });
          i += 2;
        } else {
          spreads.push({ name: `Page ${i + 1}`, pages: [{ number: i + 1, side: 'left' }] });
          i++;
        }
      }
    }

    const fullSpreadOuterW = (pageWidth * 2) + (isNet ? 0 : bOutside * 2);

    for (const spread of spreads) {
      const isSpread = spread.pages.length === 2;
      const spreadW = isSpread ? pageWidth * 2 : pageWidth;
      const bleedHoriz = isNet ? 0 : (isSpread ? bOutside * 2 : (isBookletPreset ? bOutside * 2 : bInside + bOutside));
      const outerFrameW = spreadW + bleedHoriz;
      
      const cleanBaseName = baseName ? String(baseName).replace(/_/g, ' ') : '';
      let outerFrameName = `${spread.name} — ${cleanBaseName}${bleedStr}`.replace(/_/g, ' ');
      if (isBookletPreset && facingPages) {
        outerFrameName = `${cleanBaseName} — ${spread.name}${bleedStr}`.replace(/_/g, ' ');
      }

      let frameX = cursorX;
      if (pagesDirection === 'vertical' && facingPages && spread.pages.length === 1 && spread.pages[0].side === 'right') {
        frameX = cursorX + (fullSpreadOuterW - outerFrameW);
      }

      const frame = figma.createFrame();
      frame.name = outerFrameName;
      frame.resize(outerFrameW, totalH);
      frame.x = frameX;
      frame.y = cursorY;
      frame.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }];
      frame.clipsContent = true;

      for (const page of spread.pages) {
        const innerFrame = figma.createFrame();
        let innerFrameName = '';
        if (isBookletPreset && facingPages) {
          innerFrameName = `${cleanBaseName} — ${spread.name}${isNet ? '' : ' (Safe Area)'}`;
        } else {
          const innerPrefix = (spread.pages.length === 1 && spread.name === ('Page ' + page.number)) ? spread.name : ('Page ' + page.number);
          innerFrameName = `${innerPrefix} — ${cleanBaseName}${isNet ? '' : ' (Safe Area)'}`;
        }
        innerFrame.name = innerFrameName.replace(/_/g, ' ');
        innerFrame.resize(pageWidth, pageHeight);
        innerFrame.clipsContent = false;
        innerFrame.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }];
        
        let innerX = 0;
        if (!isNet) {
          if (page.side === 'left' || page.side === 'center') {
            innerX = isSpread ? bOutside : (isBookletPreset ? bOutside : bInside);
          } else if (page.side === 'right') {
            innerX = isSpread ? bOutside + pageWidth : bOutside;
          }
        } else {
           if (page.side === 'right' && isSpread) {
              innerX = pageWidth;
           }
        }
        
        innerFrame.x = innerX;
        innerFrame.y = isNet ? 0 : bTop;
        
        innerFrame.guides = [];
        frame.appendChild(innerFrame);
      }

      const guides: Guide[] = [];
      const baseOffsetY = isNet ? 0 : bTop;
      const baseOffsetX = isNet ? 0 : (isSpread ? bOutside : (isBookletPreset ? bOutside : bInside));

      if (!isNet) {
        guides.push({ axis: 'X', offset: baseOffsetX });
        guides.push({ axis: 'X', offset: outerFrameW - (isSpread ? bOutside : (isBookletPreset ? bOutside : bOutside)) });
        guides.push({ axis: 'Y', offset: bTop });
        guides.push({ axis: 'Y', offset: totalH - bBottom });
      }

      if (mTop > 0) {
        guides.push({ axis: 'Y', offset: baseOffsetY + mTop });
      }
      if (mBottom > 0) {
        guides.push({ axis: 'Y', offset: totalH - (isNet ? 0 : bBottom) - mBottom });
      }

      if (isSpread) {
        guides.push({ axis: 'X', offset: baseOffsetX + pageWidth });
        if (mOutside > 0) {
          guides.push({ axis: 'X', offset: baseOffsetX + mOutside });
        }
        if (mInside > 0) {
          guides.push({ axis: 'X', offset: baseOffsetX + pageWidth - mInside });
          guides.push({ axis: 'X', offset: baseOffsetX + pageWidth + mInside });
        }
        if (mOutside > 0) {
          guides.push({ axis: 'X', offset: outerFrameW - (isNet ? 0 : bOutside) - mOutside });
        }
      } else if (effectiveBookletType) {
        if (mOutside > 0) {
          guides.push({ axis: 'X', offset: baseOffsetX + mOutside });
          guides.push({ axis: 'X', offset: outerFrameW - (isNet ? 0 : bOutside) - mOutside });
        }
        const folds = getFoldPositions(effectiveBookletType, spread.name, msg.payload.pageWidthMm, msg.payload.dpi);
        for (const f of folds) {
          const foldOffset = baseOffsetX + f;
          guides.push({ axis: 'X', offset: foldOffset });
          if (foldMarginPx > 0) {
            guides.push({ axis: 'X', offset: foldOffset - foldMarginPx });
            guides.push({ axis: 'X', offset: foldOffset + foldMarginPx });
          }
        }
      } else {
        const leftM = mInside;
        const rightM = mOutside;
        if (leftM > 0) {
          guides.push({ axis: 'X', offset: baseOffsetX + leftM });
        }
        if (rightM > 0) {
          guides.push({ axis: 'X', offset: outerFrameW - (isNet ? 0 : bOutside) - rightM });
        }
      }
      frame.guides = guides;
      
      frames.push(frame);

      // Advance cursor
      if (pagesDirection === 'horizontal') {
        cursorX += outerFrameW + pagesGap;
      } else {
        cursorY += totalH + pagesGap;
      }
    }

    figma.viewport.scrollAndZoomIntoView(frames);
    figma.ui.postMessage({ type: 'frame-created' });
  } else if (msg.type === 'resize') {
    figma.ui.resize(300, msg.payload.height);
  }
};
