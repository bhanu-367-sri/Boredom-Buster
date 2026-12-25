import React from 'react';

/**
 * Crisp mini 9x9 Sudoku grid preview illustration for the 3 difficulty cards
 */
export default function SudokuCardPreview({ grid, accentHex }) {
  return (
    <div
      className="relative mx-auto w-[124px] overflow-hidden rounded-xl border-2 bg-white shadow-xs sm:w-[144px]"
      style={{ borderColor: accentHex }}
      aria-hidden="true"
    >
      <div className="grid grid-cols-9">
        {grid.map((row, r) =>
          row.map((val, c) => {
            const boxRight = c === 2 || c === 5;
            const boxBottom = r === 2 || r === 5;
            return (
              <div
                key={`${r}-${c}`}
                className="flex aspect-square items-center justify-center border-[0.5px] border-[#EAE8F2] text-[0.5rem] font-extrabold sm:text-[0.58rem]"
                style={{
                  borderRightWidth: boxRight ? '1.6px' : undefined,
                  borderRightColor: boxRight ? accentHex : undefined,
                  borderBottomWidth: boxBottom ? '1.6px' : undefined,
                  borderBottomColor: boxBottom ? accentHex : undefined,
                  backgroundColor: val ? `${accentHex}1A` : '#FFFFFF',
                  color: '#1E1B3A',
                }}
              >
                {val || ''}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
