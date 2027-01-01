import Image from "next/image";
import Link from "next/link";

export default function Card({title, description, image, actionText, actionLink}){
    return (<div className="bg-white border border-slate-200 rounded-lg p-6 flex flex-col items-center text-center gap-3">
        {image && (
            <div className="flex justify-center">
                <Image src={image} alt="Hero Image" width={600} height={400} className="rounded-lg shadow-lg" />
            </div>
        )}
        <h2 className="text-xl font-bold text-slate-900">{title}</h2>
        <p className="text-lg text-slate-600 mb-8">{description}</p>
        {actionText && actionLink && (
            <div className="flex justify-center mb-2 mt-auto">
                <Link href={actionLink} className="bg-blue-700 text-white px-6 py-3 rounded-lg hover:bg-blue-800 transition">{actionText}</Link>
            </div>
        )}
    </div>)
} 