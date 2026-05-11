export function ProductRow({data}) {
    return (
        <div className="productTable">
            <div className="productRow">{data.name}</div>
            <div className="productRow">{data.price}</div>
            <div className="productRow">{String(data.stocked)}</div>
        </div>
    )
}