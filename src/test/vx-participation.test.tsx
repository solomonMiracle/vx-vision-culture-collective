import {cleanup,fireEvent,render,screen} from "@testing-library/react";
import {afterEach,describe,it,expect,vi} from "vitest";
import {VXParticipation} from "@/components/VXParticipation";
vi.mock("@tanstack/react-router",()=>({Link:({children,to}:{children:React.ReactNode;to:string})=><a href={to}>{children}</a>}));
afterEach(cleanup);
describe("VX participation",()=>{
 it("gives each pathway its own enquiry destination and contextual image",()=>{
   render(<VXParticipation/>);
   expect(screen.getByRole("link",{name:"Enquire about speaking"})).toHaveAttribute("href","mailto:info@vxsummit.com?subject=VX%20speaking%20opportunity");
   fireEvent.click(screen.getByRole("button",{name:"Exhibit"}));
   expect(screen.getByRole("button",{name:"Exhibit"})).toHaveAttribute("aria-pressed","true");
   expect(screen.getByRole("link",{name:"Enquire about exhibiting"})).toHaveAttribute("href","mailto:info@vxsummit.com?subject=VX%20exhibition%20opportunity");
   fireEvent.click(screen.getByRole("button",{name:"Partner"}));
   expect(screen.getByRole("link",{name:"Enquire about partnerships"})).toHaveAttribute("href","mailto:info@vxsummit.com?subject=VX%20partnership%20opportunity");
   expect(screen.getByRole("img",{name:"Two VX delegates shaking hands"})).toBeInTheDocument();
 });
});
