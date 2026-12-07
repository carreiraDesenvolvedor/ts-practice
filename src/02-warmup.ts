type Category = 'clothes' | 'eletronics' | 'home'
type Product = {
    id: number,
    name: string,
    category: Category,
    price: number,
    stock: number
}

const products: Product[] = [
    {id: 1, name: 'Shirt', category: 'clothes', price: 50, stock: 10},
    {id: 2, name: 'Shoes', category: 'clothes', price: 120, stock: 0},
    {id: 3, name: 'Phone', category:'eletronics', price: 900, stock: 3},
    {id: 4, name: 'Cable', category: 'eletronics', price: 15, stock: 40},
    {id: 5, name: 'Mug', category: 'home', price: 20, stock: 5}
]

const inStock = (products: Product[] = []) : Product[] => {
    return products.filter((item) => item.stock > 0)
}

const names = (products: Product[]): string[] => {
    return products.map((item) => item.name).sort((a, b) => a.localeCompare(b))
}

const stockValue = (products: Product[]): number => {
    return products.reduce((total, product) => (product.stock * product.price) + total , 0)
}

const byCategory = (products: Product[]): Partial<Record<Category, Product[]>> => {

    const result: Partial<Record<Category, Product[]>> = {};

    products.forEach((product) => {
        const category = product.category
        if(typeof result[category] === 'undefined'){
            result[category] = [
                product
            ]
        }else {
            result[category].push(product)
        }
    })

    return result;

}

const findById = (products: Product[], id: number): Product | undefined => {
    return products.find((product) => product.id === id)
}

console.log(`inStock`, inStock(products))

console.log('findBy', findById(products, 2))



console.log('names', names(products))

console.log('products', products);

console.log('stockValue', stockValue(products))

console.log('byCategory', byCategory(products))