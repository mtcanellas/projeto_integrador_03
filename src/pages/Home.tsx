

function Home() {
    return (
        <>
            <div className="bg-slate-100 flex justify-center py-12">
                <div className='container grid grid-cols-2 text-slate-800 px-4'>
                    
                    
                    <div className="flex flex-col gap-4 items-center justify-center py-4 text-center lg:text-left lg:items-start">
                        <h2 className='text-5xl font-bold leading-tight'>
                            Seja bem vinde!
                        </h2>
                        <p className='text-xl'>
                            Aqui você encontra Medicamentos e Cosméticos com os melhores preços!
                        </p>

                        <div className="flex justify-around gap-4">
                            <button className='rounded bg-indigo-700 text-white py-2 px-6 hover:bg-indigo-900 transition-all duration-300 shadow-md'>
                                Cadastrar Produto
                            </button>
                        </div>
                    </div>

                    
                    <div className="flex justify-center items-center">
                        <img 
                            src="https://imgur.com/Xeg8red.png" 
                            alt="Ilustração Farmácia" 
                            className='w-2/3 lg:w-full max-w-100'
                        />
                    </div>

                </div>
            </div>
        </>
    );
}

export default Home;