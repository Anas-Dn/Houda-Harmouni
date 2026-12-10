import { faSquareInstagram, faTelegram, faTiktok, faYoutube } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import image from "../assets-home/abouthome.jpeg"

export default function AboutHero() {
  return (
    <div className="text-white gap-10 flex flex-col-reverse min-[1000px]:flex-row justify-center items-center py-30 px-10">
      <div className="max-w-150 flex flex-col justify-center items-center min-[1000px]:items-start min-[1000px]:justify-start">
        <h1 className="text-7xl min-[1100px]:text-8xl font-black mb-2">من أنا؟</h1>
        <h1 className="text-7xl min-[1100px]:text-8xl font-black mb-2 text-(--gold)">هدى أبحمان</h1>
        <p className="text-2xl font-normal mt-7 w-full min-[1000px]:w-4/5 text-center min-[1000px]:text-start">لايف كوتش أرافقك لتجاوز التوتر واستعادة سلامك الداخلي، من خلال تقنيات عميقة وبسيطة تساعدك على التغيير الحقيقي.</p>
        <span className="text-lg text-(--gold) mt-6 block font-medium">لأن التغيير الحقيقي يبدأ من الداخل</span>
        <div className="mt-6 flex gap-6">
            <div className="group hover:shadow-[0_2px_10px_rgba(255,215,0,0.7)] hover:-translate-y-2 hover:border-(--gold) duration-400 transition-all bg-[#2d12440d] flex items-center justify-center p-3 rounded-xl cursor-pointer border border-[#dca01133]"><FontAwesomeIcon icon={faTiktok} className="text-xl group-hover:text-(--gold-light) text-(--gold)"/></div>
            <div className="group hover:shadow-[0_2px_10px_rgba(255,215,0,0.7)] hover:-translate-y-2 hover:border-(--gold) duration-400 transition-all bg-[#2d12440d] flex items-center justify-center p-3 rounded-xl cursor-pointer border border-[#dca01133]"><FontAwesomeIcon icon={faSquareInstagram} className="text-xl group-hover:text-(--gold-light) text-(--gold)" /></div>
            <div className="group hover:shadow-[0_2px_10px_rgba(255,215,0,0.7)] hover:-translate-y-2 hover:border-(--gold) duration-400 transition-all bg-[#2d12440d] flex items-center justify-center p-3 rounded-xl cursor-pointer border border-[#dca01133]"><FontAwesomeIcon icon={faYoutube} className="text-xl group-hover:text-(--gold-light) text-(--gold)" /></div>
            <div className="group hover:shadow-[0_2px_10px_rgba(255,215,0,0.7)] hover:-translate-y-2 hover:border-(--gold) duration-400 transition-all bg-[#2d12440d] flex items-center justify-center p-3 rounded-xl cursor-pointer border border-[#dca01133]"><FontAwesomeIcon icon={faTelegram} className="text-xl group-hover:text-(--gold-light) text-(--gold)" /></div>
        </div>
      </div>
      <div className="max-w-120 shrink-0">
        <img src={image} alt="" className="w-120 rounded-4xl border border-(--gold) p-1"/>
      </div>
    </div>
  )
}
