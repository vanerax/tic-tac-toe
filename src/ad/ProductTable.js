import { ProductCategoryRow } from './ProductCategoryRow';

export function ProductTable({data}) {
    
    const map = data.reduce((acc, cur, idx, arr) => {
        let category = cur.category;
        if (acc.hasOwnProperty(category)) {
            acc[category].push(cur);
        } else {
            acc[category] = [cur];
        }
        return acc;
    }, {});
    
    const rows = Object.keys(map).map(key => 
        <li key={key} className="categoryRow">
            <ProductCategoryRow category={key} data={map[key]}></ProductCategoryRow>
        </li>
    );

    return (
        <ul className="categoryTable">
            {rows}
        </ul>
    )
}