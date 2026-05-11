import { SearchBar } from './SearchBar';
import { ProductTable } from './ProductTable';

export function FilterableProductTable({data}) {
    return (
        <div>
            <SearchBar></SearchBar>
            <ProductTable data={data}></ProductTable>
        </div>
    )
}
