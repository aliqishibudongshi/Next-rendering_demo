import Link from 'next/link'

export default function Products() {
    return (
        <div>
            <h1 className='text-2xl font-bold'>Products Page</h1>
            <div className='flex flex-col cursor-pointer'>
                <Link href={"/products/1"}>Product 1</Link>
                <Link href={"/products/2"}>Product 2</Link>
                <Link href={"/products/3"}>Product 3</Link>
            </div>
        </div>
    )
}
