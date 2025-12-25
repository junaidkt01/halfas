import Image from "next/image"
import "./components.css"
import { WorksButton } from "./Buttons"
import { works } from "@/cms/works"

const WorksList = () => {
    return (
        <div className="works_list" >
            <div className="works_list_head" >
                <h2 className="font_playfair" >Selected Work Experience</h2>
                <p>Last updated: 02/08/25</p>
            </div>

            <div className="grid gap-12" >
                {
                    works.map((item, i) => {
                        return (
                            <div key={i} className="works_list_body" style={{ backgroundImage: `url(${item.product_image})` }} >
                                <div className="absolute bg-[#000000CC] w-full h-full" ></div>
                                <div className="relative grid gap-8 px-12 py-24" >
                                    <Image className="work_logo" alt="" src={item.logo.icon} height={item.logo.height} width={item.logo.width} />
                                    <div className="work_description" >
                                        <p>{item.description}</p>
                                    </div>
                                    <div className="max-w-3xs">
                                        {/* Head */}
                                        <div className="flex items-center gap-2 pb-4 border-b border-[#FFFFFF33]">
                                            <Image className="work_logo" alt="" src={item.table_data.icon} width={16} height={16} />
                                            <span className="text-sm font-medium tracking-wide">{item.table_data.title}</span>
                                        </div>

                                        {/* Rows */}
                                        {
                                            item.table_data.data.map((val, i) => {
                                                return (
                                                    <div key={i} className="divide-y divide-white/10 border-b border-[#FFFFFF33]">
                                                        <div className="grid grid-cols-12 py-4 gap-8">
                                                            <span className="col-span-2 text-white/75 text-sm">{val.title}</span>
                                                            <span className="col-span-9 text-white text-sm font-medium">
                                                                {val.value}
                                                            </span>
                                                        </div>
                                                    </div>
                                                )
                                            })
                                        }
                                    </div>

                                    <div>
                                        <WorksButton />
                                    </div>
                                </div>

                            </div>
                        )
                    })
                }
            </div>
        </div>
    )
}

export default WorksList


// import Image from "next/image"
// import "./components.css"
// import { WorksButton } from "./Buttons"
// import { works } from "@/cms/works"

// const WorksList = () => {
//     return (
//         <div className="works_list" >
//             <div className="works_list_head" >
//                 <h2 className="font_playfair" >Selected Work Experience</h2>
//                 <p>Last updated: 02/08/25</p>
//             </div>

//             <div className="grid gap-12" >
//                 {
//                     works.map((item, i) => {
//                         return (
//                             <div key={i} className="works_list_body" style={{ backgroundImage: `url(${item.product_image})` }} >
//                                 <div className="absolute bg-[#000000CC] w-full h-full" ></div>
//                                 <div className="relative grid gap-8 px-12 py-24" >
//                                     <Image className="work_logo" alt="" src={item.logo.icon} height={item.logo.height} width={item.logo.width} />
//                                     <div className="work_description" >
//                                         <p>{item.description}</p>
//                                     </div>
//                                     <div className="max-w-3xl">
//                                         {/* Header */}
//                                         <div className="flex items-center gap-2 pb-4 border-b border-white/10">
//                                             <svg
//                                                 className="w-5 h-5 text-white/80"
//                                                 fill="none"
//                                                 stroke="currentColor"
//                                                 strokeWidth="1.5"
//                                                 viewBox="0 0 24 24"
//                                             >
//                                                 <path strokeLinecap="round" strokeLinejoin="round" d="M3 7h6v13H3zM9 3h6v17H9zM15 11h6v9h-6z" />
//                                             </svg>
//                                             <span className="text-sm font-medium tracking-wide"></span>
//                                         </div>

//                                         {/* Rows */}
//                                         {
//                                             item.table_data.data.map((val, i) => {
//                                                 return (
//                                                     <div key={i} className="divide-y divide-white/10">
//                                                         {/* Product */}
//                                                         <div className="grid grid-cols-12 py-4">
//                                                             <span className="col-span-3 text-white/60 text-sm">Product</span>
//                                                             <span className="col-span-9 text-white text-sm font-medium">
//                                                                 B2C App & Web
//                                                             </span>
//                                                         </div>

//                                                         {/* Role */}
//                                                         <div className="grid grid-cols-12 py-4">
//                                                             <span className="col-span-3 text-white/60 text-sm">Role</span>
//                                                             <span className="col-span-9 text-white text-sm font-medium">
//                                                                 Product Designer
//                                                             </span>
//                                                         </div>

//                                                         {/* Period */}
//                                                         <div className="grid grid-cols-12 py-4">
//                                                             <span className="col-span-3 text-white/60 text-sm">Period</span>
//                                                             <span className="col-span-9 text-white text-sm font-medium">
//                                                                 8 Months <span className="text-white/60">|</span> 2024 – 2025
//                                                             </span>
//                                                         </div>
//                                                     </div>
//                                                 )
//                                             })
//                                         }
//                                     </div>

//                                     <div>
//                                         <WorksButton />
//                                     </div>
//                                 </div>

//                             </div>
//                         )
//                     })
//                 }
//             </div>
//         </div>
//     )
// }

// export default WorksList
