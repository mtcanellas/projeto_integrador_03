import { type ReactNode } from 'react'
import { Link } from 'react-router-dom'

function Navbar() {

    let component: ReactNode

    component = (
        <div className="w-full flex justify-center py-4 bg-indigo-900 text-white">
            <div className="container flex flex-col md:flex-row justify-between items-center text-lg px-4 gap-4">
                <Link
                    to="/home"
                    className="text-2xl font-bold"
                >
                   
                       <img src="https://imgur.com/1NQ71Q7.png" 
                       alt="Logo Farmacia"
                       className='w-40 h-18 object-contain'
                        />
                </Link>

                <div className="flex gap-4 flex-wrap justify-center">
                    <Link
                        to="/categorias"
                        className="hover:underline"
                    >
                        Categorias
                    </Link>
                    <Link
                        to="/cadastrarCategoria"
                        className="hover:underline"
                    >
                        Cadastrar categoria
                    </Link>
                </div>
            </div>
        </div>
    )

    return (
        <>
            {component}
        </>
    )
}

export default Navbar