import Form from "@/components/molecules/form/Form";
import Image from "next/image";

export default function Home() {
  return (
    <div className="w-full h-full flex items-center align-middle justify-center bg-background">
      <div className="w-1/3 p-16 bg-card rounded-xl h-1/2 content-center align-middle">
        <Form
          inputs={[
            {
              label: 'Name',
              type: 'text',
              name: 'name',
            },
            {
              label: 'Quantity',
              type: 'number',
              name: 'quantity',
            },
            {
              label: 'Message',
              type: 'textarea',
              name: 'email',
            },
            {
              label: 'Time and Date',
              type: 'datetime',
              name: 'datetime',
            },

          ]}
        />
      </div>
    </div>
  );
}
