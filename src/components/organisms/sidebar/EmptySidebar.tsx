import { Sidebar } from "react-pro-sidebar";
import { SidebarProps } from "./Sidebar";
import { Image } from "@/components/atoms/image/Image";

export function EmptySidebar(props: SidebarProps) {
  return (
    <Sidebar
      style={{ border: 'none' }}
      onBackdropClick={() => props.setToggled(false)}
      backgroundColor={'#014D45'}
      toggled={props.toggled}
      customBreakPoint='800px'
      onBreakPoint={props.setBroken}

    >
      <div className=' w-full flex justify-center items-center py-5'>
        <Image alt='hkt logo' image='hktLogo' size='lg' />
      </div>
    </Sidebar>
  )
}
