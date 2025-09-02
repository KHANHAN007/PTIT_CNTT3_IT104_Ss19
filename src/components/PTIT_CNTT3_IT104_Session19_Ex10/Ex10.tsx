import React from 'react'

interface ItemProps {
    index: number,
    selected: boolean,
    onSelect: (index: number) => void
}

const Item = React.memo(function Item({ index, selected, onSelect }: ItemProps) {
    console.log("render item", index);
    return (
        <div
            style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                padding: "8px 12px",
                borderBottom: "1px solid #e5e7eb",
                background: selected ? "#1d4ed8" : "#fff",
                color: selected ? "#fff" : "#111",
                transition: "background .25s"
            }}
        >
            <span style={{ width: 40, fontVariantNumeric: "tabular-nums" }}>{index}</span>
            <button
                onClick={() => onSelect(index)}
                style={{
                    padding: "6px 12px",
                    borderRadius: 6,
                    border: "1px solid #1d4ed8",
                    background: selected ? "#fff" : "#1d4ed8",
                    color: selected ? "#1d4ed8" : "#fff",
                    cursor: "pointer",
                    fontSize: 14
                }}
            >
                {selected ? "Đang chọn" : "Chọn"}
            </button>
        </div>
    );
}, (prev, next) => prev.selected === next.selected);

function Ex10() {
    const [selected, setSelected] = React.useState<number | null>(null);
    const handleSelect = React.useCallback((i: number) => {
        setSelected(prev => (prev === i ? null : i));
    }, []);
    const items = React.useMemo(() => Array.from({ length: 100 }, (_, i) => i), []);
    return (
        <div
            style={{
                fontFamily: "sans-serif",
                maxWidth: 420,
                margin: "24px auto",
                border: "1px solid #e5e7eb",
                borderRadius: 8,
                overflow: "hidden",
                boxShadow: "0 4px 12px rgba(0,0,0,.06)"
            }}
        >
            <div
                style={{
                    padding: "12px 16px",
                    fontWeight: 600,
                    background: "#f1f5f9",
                    borderBottom: "1px solid #e5e7eb"
                }}
            >
                Danh sách (100 items) - Selected: {selected ?? "None"}
            </div>
            {items.map(i => (
                <Item
                    key={i}
                    index={i}
                    selected={selected === i}
                    onSelect={handleSelect}
                />
            ))}
        </div>
    );
}

export default Ex10
