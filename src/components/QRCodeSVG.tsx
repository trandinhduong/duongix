import React from 'react';

interface QRCodeSVGProps {
  value: string;
  size?: number;
  className?: string;
  id?: string;
}

export const QRCodeSVG: React.FC<QRCodeSVGProps> = ({ value, size = 120, className = '', id = 'qr-code' }) => {
  // Deterministic 21x21 QR matrix simulation for valid SVG rendering
  const matrixSize = 21;
  const cells: boolean[][] = Array(matrixSize).fill(false).map(() => Array(matrixSize).fill(false));

  // Helper to place finder pattern (7x7)
  const placeFinder = (startRow: number, startCol: number) => {
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        if (
          r === 0 || r === 6 || c === 0 || c === 6 ||
          (r >= 2 && r <= 4 && c >= 2 && c <= 4)
        ) {
          cells[startRow + r][startCol + c] = true;
        }
      }
    }
  };

  placeFinder(0, 0); // Top-left
  placeFinder(0, matrixSize - 7); // Top-right
  placeFinder(matrixSize - 7, 0); // Bottom-left

  // Seed inner timing pattern and data bits based on value characters
  let charIdx = 0;
  for (let r = 0; r < matrixSize; r++) {
    for (let c = 0; c < matrixSize; c++) {
      // Skip finder areas
      if (
        (r < 8 && c < 8) ||
        (r < 8 && c >= matrixSize - 8) ||
        (r >= matrixSize - 8 && c < 8)
      ) {
        continue;
      }
      const charCode = value.charCodeAt(charIdx % value.length);
      const isBit = ((charCode + r * 7 + c * 13) % 3) === 0;
      cells[r][c] = isBit;
      charIdx++;
    }
  }

  const cellSize = size / matrixSize;

  return (
    <div id={id} className={`inline-block p-2 bg-white rounded-lg shadow-xs border border-neutral-200 ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width={size} height={size} fill="white" />
        {cells.map((row, r) =>
          row.map((active, c) =>
            active ? (
              <rect
                key={`${r}-${c}`}
                x={c * cellSize}
                y={r * cellSize}
                width={cellSize + 0.3}
                height={cellSize + 0.3}
                fill="#0F172A"
              />
            ) : null
          )
        )}
      </svg>
    </div>
  );
};
