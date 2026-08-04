figma.showUI(__html__, { themeColors: true, width: 300, height: 640 });

figma.ui.onmessage = msg => {
  if (msg.type === 'create-frame') {
    const { baseName, bleedStr, pageWidth, pageHeight, bleedPx, marginPx, isNet, pagesCount, pagesDirection, pagesGap, facingPages, firstPageSingle } = msg.payload;

    const frames: FrameNode[] = [];
    const totalH = pageHeight + (isNet ? 0 : bleedPx * 2);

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

    if (!facingPages) {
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

    for (const spread of spreads) {
      const isSpread = spread.pages.length === 2;
      const spreadW = isSpread ? pageWidth * 2 : pageWidth;
      const outerFrameW = spreadW + (isNet ? 0 : bleedPx * 2);
      
      const outerFrameName = `${spread.name} — ${baseName}${bleedStr}`;
      const frame = figma.createFrame();
      frame.name = outerFrameName;
      frame.resize(outerFrameW, totalH);
      frame.x = cursorX;
      frame.y = cursorY;
      frame.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }];
      frame.clipsContent = false;

      for (const page of spread.pages) {
        const innerFrame = figma.createFrame();
        const innerPrefix = (spread.pages.length === 1 && spread.name === ('Page ' + page.number)) ? spread.name : ('Page ' + page.number);
        innerFrame.name = innerPrefix + ' — ' + baseName + (isNet ? '' : ' (Safe Area)');
        innerFrame.resize(pageWidth, pageHeight);
        innerFrame.clipsContent = false;
        innerFrame.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }];
        
        let innerX = 0;
        if (!isNet) {
          if (page.side === 'left' || page.side === 'center') {
            innerX = bleedPx;
          } else if (page.side === 'right') {
            innerX = isSpread ? bleedPx + pageWidth : bleedPx;
          }
        } else {
           if (page.side === 'right' && isSpread) {
              innerX = pageWidth;
           }
        }
        
        innerFrame.x = innerX;
        innerFrame.y = isNet ? 0 : bleedPx;
        
        const innerGuides: Guide[] = [];
        if (marginPx > 0) {
          innerGuides.push({ axis: 'X', offset: marginPx });
          innerGuides.push({ axis: 'X', offset: pageWidth - marginPx });
          innerGuides.push({ axis: 'Y', offset: marginPx });
          innerGuides.push({ axis: 'Y', offset: pageHeight - marginPx });
        }
        innerFrame.guides = innerGuides;
        
        frame.appendChild(innerFrame);
      }

      const guides: Guide[] = [];
      if (!isNet) {
        guides.push({ axis: 'X', offset: bleedPx });
        guides.push({ axis: 'X', offset: outerFrameW - bleedPx });
        guides.push({ axis: 'Y', offset: bleedPx });
        guides.push({ axis: 'Y', offset: totalH - bleedPx });
        
        if (marginPx > 0) {
          guides.push({ axis: 'X', offset: bleedPx + marginPx });
          guides.push({ axis: 'X', offset: outerFrameW - bleedPx - marginPx });
          guides.push({ axis: 'Y', offset: bleedPx + marginPx });
          guides.push({ axis: 'Y', offset: totalH - bleedPx - marginPx });
        }
        
        if (isSpread) {
          guides.push({ axis: 'X', offset: bleedPx + pageWidth });
          if (marginPx > 0) {
            guides.push({ axis: 'X', offset: bleedPx + pageWidth - marginPx });
            guides.push({ axis: 'X', offset: bleedPx + pageWidth + marginPx });
          }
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
