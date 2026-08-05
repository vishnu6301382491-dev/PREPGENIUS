import React, { useState, useEffect, useRef } from 'react';

export default function OJPanelResizer({
  leftPanel,
  topRightPanel,
  bottomRightPanel,
  isBottomCollapsed = false,
  onToggleBottomCollapse
}) {
  const [leftWidth, setLeftWidth] = useState(() => {
    try {
      return parseFloat(localStorage.getItem('pg_oj_left_width') || '32');
    } catch {
      return 32;
    }
  });

  const [topHeight, setTopHeight] = useState(() => {
    try {
      return parseFloat(localStorage.getItem('pg_oj_top_height') || '60');
    } catch {
      return 60;
    }
  });

  const isDraggingLeftRef = useRef(false);
  const isDraggingTopRef = useRef(false);
  const containerRef = useRef(null);

  useEffect(() => {
    localStorage.setItem('pg_oj_left_width', leftWidth.toString());
  }, [leftWidth]);

  useEffect(() => {
    localStorage.setItem('pg_oj_top_height', topHeight.toString());
  }, [topHeight]);

  const handleMouseDownLeft = (e) => {
    e.preventDefault();
    isDraggingLeftRef.current = true;
    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';

    const handleMouseMove = (event) => {
      if (!isDraggingLeftRef.current || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const newWidthPercent = ((event.clientX - rect.left) / rect.width) * 100;
      if (newWidthPercent >= 18 && newWidthPercent <= 55) {
        setLeftWidth(newWidthPercent);
      }
    };

    const handleMouseUp = () => {
      isDraggingLeftRef.current = false;
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
  };

  const handleMouseDownTop = (e) => {
    e.preventDefault();
    isDraggingTopRef.current = true;
    document.body.style.cursor = 'row-resize';
    document.body.style.userSelect = 'none';

    const handleMouseMove = (event) => {
      if (!isDraggingTopRef.current || !containerRef.current) return;
      const rightCol = containerRef.current.querySelector('.oj-right-column');
      if (!rightCol) return;
      const rect = rightCol.getBoundingClientRect();
      const newHeightPercent = ((event.clientY - rect.top) / rect.height) * 100;
      if (newHeightPercent >= 25 && newHeightPercent <= 85) {
        setTopHeight(newHeightPercent);
      }
    };

    const handleMouseUp = () => {
      isDraggingTopRef.current = false;
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
  };

  return (
    <div className="oj-three-panel-container" ref={containerRef}>
      {/* Left Panel: Problem Details */}
      <div className="oj-panel oj-left-panel" style={{ width: `${leftWidth}%` }}>
        {leftPanel}
      </div>

      {/* Vertical Splitter */}
      <div
        className="oj-splitter oj-splitter-vertical"
        onMouseDown={handleMouseDownLeft}
        title="Drag to resize panels"
      >
        <div className="splitter-handle" />
      </div>

      {/* Right Column: Code Editor (Top) + Output/Console (Bottom) */}
      <div className="oj-right-column" style={{ width: `${100 - leftWidth}%` }}>
        <div
          className="oj-panel oj-top-right-panel"
          style={{ height: isBottomCollapsed ? 'calc(100% - 40px)' : `${topHeight}%` }}
        >
          {topRightPanel}
        </div>

        {!isBottomCollapsed && (
          <div
            className="oj-splitter oj-splitter-horizontal"
            onMouseDown={handleMouseDownTop}
            title="Drag to resize editor vs output panel"
          >
            <div className="splitter-handle" />
          </div>
        )}

        <div
          className={`oj-panel oj-bottom-right-panel ${isBottomCollapsed ? 'collapsed' : ''}`}
          style={{ height: isBottomCollapsed ? '40px' : `${100 - topHeight}%` }}
        >
          {bottomRightPanel}
        </div>
      </div>
    </div>
  );
}
