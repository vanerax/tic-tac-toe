import { ProductRow } from './ProductRow'

export function ProductCategoryRow({category, data}) {
    return (
        <div className="productCategoryContainer">
            <h1>{category}</h1>
            <ul className="productCategoryTable">
                {data.map(row => 
                    <li key={row.name} className="productCategoryRow">
                        <ProductRow data={row}></ProductRow>
                    </li>
                )}
            </ul>
        </div>

    )
}