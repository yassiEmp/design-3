import Image from "next/image";
import logo from "@/source.png"
import LogoCloud from "@/components/logo-cloud";
export default function Home() {
  return (
    <main className="mt-12 flex items-center flex-col">
      <nav className="flex justify-between items-center w-[80%] min-w-[310px] max-w-[1000px]">
        <div className="flex gap-2w-fit ">
          <Image src={logo} alt="a picture of me" className="border border-white w-14 h-14 object-cover rounded-full" width={100} height={100} />
          <div>
            <p className="text-xl/relaxed font-bold text-foreground">Yassi Yari</p>
            <p className="text-2xs/snug text-secondary">Product Designer/dev</p>
          </div>
        </div>
        <div className="flex gap-2">
          <div className="w-10 ml-2 mr-2 h-10 rounded-full white p-2 grid place-items-center shadow-sm text-foreground border border-secondary/10 hover:shadow-primary transition-shadow">
            <Image src='./linkedin.svg' className="w-4 h-4 object-cover" alt="linkdin icon" width={50} height={50} />
          </div>
          <div className="flex gap-2 w-fit ml-2 mr-2 h-10 rounded-full pl-4 pr-4 p-0 justify-center items-center shadow-sm border border-secondary/10 hover:shadow-primary transition-shadow text-foreground">
            <Image src='./x.svg' className="w-4 h-4 object-cover" alt="linkdin icon" width={50} height={50} />
            <p className="text-secondary hidden sm:inline-block">Follow</p>
          </div>
        </div>
      </nav>

      <h1 className="text-3xl sm:text-6xl text-foreground text-justify mt-32 w-[80%] min-w-[310px] max-w-[1000px]">Designer Specialised in taking digital product from tought to <span className="text-primary">real word result</span>.</h1>
      <p className="text-2xl sm:text-3xl text-secondary mt-6 text-pretty w-[80%] min-w-[310px] max-w-[1000px]">
        With 5+ year of experience in product designing and software development i help businesses build their idea from the ground up 
      </p>
      <div className="mt-12 text-2xl flex gap-4 items-center w-[80%] min-w-[310px] max-w-[1000px] pb-2">
        <div className="bg-white p-4 text-primary font-semibold rounded-full shadow-sm border border-secondary/10 hover:shadow-primary transition-shadow ">
          <p>My services</p>
        </div>
        <div className="text-secondary underline underline-offset-8">
          <p>About me </p>
        </div>
      </div>
      <LogoCloud />
    </main>
  );
}
