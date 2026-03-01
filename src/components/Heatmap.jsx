import React from 'react';

const levels = {
    empty: 'bg-[#F3F4F6]',
    1: 'bg-[#FEE2E2]',
    2: 'bg-[#FECACA]',
    3: 'bg-[#F59E0B]',
    4: 'bg-[#84CC16]',
    5: 'bg-[#22C55E]',
};

// Generate dummy heatmap data
const getDummyData = () => {
    const days = 30;
    const data = [];
    for (let i = 0; i < days; i++) {
        // Random level, heavier towards empty and low
        let rand = Math.random();
        let level = 'empty';
        if (rand > 0.9) level = '5';
        else if (rand > 0.7) level = '4';
        else if (rand > 0.5) level = '3';
        else if (rand > 0.3) level = '2';
        else if (rand > 0.2) level = '1';

        data.push({ date: `Day ${i + 1}`, level });
    }
    return data;
}

export const Heatmap = () => {
    const data = getDummyData();
    const cellSize = '32px';

    // Break into weeks (7 days per column essentially)
    const columns = [];
    for (let i = 0; i < data.length; i += 7) {
        columns.push(data.slice(i, i + 7));
    }

    return (
        <div className="flex flex-col gap-2 font-sans font-medium">
            <div className="flex gap-[3px]">
                {columns.map((col, colIdx) => (
                    <div key={colIdx} className="flex flex-col gap-[3px]">
                        {col.map((day, dayIdx) => (
                            <div
                                key={dayIdx}
                                className={`w-[32px] h-[32px] rounded-[4px] transition-colors duration-200 cursor-pointer hover:ring-2 ring-offset-1 ring-[#7C3AED] ${levels[day.level] || levels.empty}`}
                                title={`${day.date}: Level ${day.level}`}
                            />
                        ))}
                    </div>
                ))}
            </div>
            <div className="flex items-center gap-2 mt-4 text-[0.75rem] text-[#6B7280]">
                <span>Less</span>
                <div className="flex gap-1">
                    <span className={`w-3 h-3 rounded-sm ${levels.empty}`}></span>
                    <span className={`w-3 h-3 rounded-sm ${levels['1']}`}></span>
                    <span className={`w-3 h-3 rounded-sm ${levels['3']}`}></span>
                    <span className={`w-3 h-3 rounded-sm ${levels['4']}`}></span>
                    <span className={`w-3 h-3 rounded-sm ${levels['5']}`}></span>
                </div>
                <span>More</span>
            </div>
        </div>
    )
}
