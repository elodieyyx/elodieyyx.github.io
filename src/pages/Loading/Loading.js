import React, { useEffect, useState } from "react";

const RECEIPT_LINES = [
    { label: "order", value: "#2026" },
    { label: "item",  value: "menu" },
    { label: "prep",  value: "plating" },
    { label: "drink", value: "matcha" },
    { label: "status", value: "ready" },
];

export default function Loading({ onFinish }) {
    const [activeLine, setActiveLine] = useState(-1);
    const [typedCount, setTypedCount] = useState(0);
    const [isComplete, setIsComplete] = useState(false);
    const [exit, setExit] = useState(false);

    useEffect(() => {
        let cancelled = false;
        const timers = [];
        const TYPE_SPEED = 68;
        const LINE_PAUSE = 280;

        const schedule = (fn, delay) => {
            const timer = setTimeout(() => {
                if (!cancelled) fn();
            }, delay);
            timers.push(timer);
        };

        const typeLine = (lineIndex, charIndex = 0) => {
            if (lineIndex >= RECEIPT_LINES.length) {
                setIsComplete(true);
                schedule(() => setExit(true), 700);
                schedule(onFinish, 1500);
                return;
            }

            setActiveLine(lineIndex);
            setTypedCount(charIndex);

            if (charIndex < RECEIPT_LINES[lineIndex].value.length) {
                schedule(() => typeLine(lineIndex, charIndex + 1), TYPE_SPEED);
                return;
            }

            schedule(() => typeLine(lineIndex + 1, 0), LINE_PAUSE);
        };

        schedule(() => typeLine(0, 0), 620);

        return () => {
            cancelled = true;
            timers.forEach(clearTimeout);
        };
    }, [onFinish]);

    const visibleLines = activeLine < 0
        ? []
        : RECEIPT_LINES.slice(0, Math.min(activeLine + 1, RECEIPT_LINES.length));

    return (
        <div className={`loading-screen ${exit ? "exit" : ""}`}>
            <div className="receiptPrinter" aria-label="Loading portfolio">
                <div className="receiptSlot" aria-hidden="true" />
                <div className="receiptPaper">
                    <div className="receiptHeader">
                        <span className="receiptKicker">Brunch Bar · Table 01</span>
                        <strong>Today's Menu</strong>
                    </div>

                    <div className="receiptRule" />

                    <div className="receiptLines">
                        {visibleLines.map((line, index) => (
                            <div
                                className={`receiptLine${index === activeLine && !isComplete ? " isTyping" : ""}`}
                                key={line.label}
                            >
                                <span>{line.label}</span>
                                <span>{index === activeLine ? line.value.slice(0, typedCount) : line.value}</span>
                            </div>
                        ))}
                    </div>

                    <div className={`receiptStamp${isComplete ? " isVisible" : ""}`}>
                        served
                    </div>
                </div>
            </div>
        </div>
    );
}
