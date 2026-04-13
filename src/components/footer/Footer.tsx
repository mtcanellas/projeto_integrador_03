import { FacebookLogoIcon, InstagramLogoIcon, LinkedinLogoIcon } from "@phosphor-icons/react"
import { type ReactNode } from "react"

function Footer() {

    let data = new Date().getFullYear()

    let component: ReactNode
    
    component = (
        <div className="flex justify-center bg-indigo-900 text-white w-full">
            <div className="container flex flex-col items-center py-6 px-4 text-center">
                <p className='text-xl font-bold'>
                    Farmacia Generation | Copyright: {data}
                </p>
                <p className='text-lg mt-2'>Acesse nossas redes sociais</p>
                <div className='flex gap-4 mt-4'>
                    <LinkedinLogoIcon size={40} weight='bold' className="cursor-pointer hover:text-indigo-300 transition-colors" />
                    <InstagramLogoIcon size={40} weight='bold' className="cursor-pointer hover:text-indigo-300 transition-colors" />
                    <FacebookLogoIcon size={40} weight='bold' className="cursor-pointer hover:text-indigo-300 transition-colors" />
                </div>
            </div>
        </div>
    )

    return (
        <>
            { component }
        </>
    )
}

export default Footer