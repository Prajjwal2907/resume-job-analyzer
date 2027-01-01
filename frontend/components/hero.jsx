import Image from "next/image";
import Link from "next/link";

export default function Hero({headline, subheadline, ctatext, ctalink, image}){
    return (
        <section className="bg-blue-50 px-6">
            {image && (
                <div className="flex justify-center mb-8">
                    <Image src={image} alt="APP ICON" width={200} height={200} className=" max-w-xl h-auto rounded-lg shadow-lg text-slate-900" />
                </div>
            )}
            <h1 className="text-3xl md:text-5xl font-bold text-center text-slate-900 mb-4">{headline}</h1>
            <p className="text-lg text-center text-slate-600 mb-8">{subheadline}</p>
            <div className="flex justify-center">
                <Link href={ctalink} className="text-center bg-blue-700 text-white px-25 py-8 text-2xl rounded-lg hover:bg-blue-800 transition mb-8">{ctatext}</Link>
            </div>
        </section>
    )
}