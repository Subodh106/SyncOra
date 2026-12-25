"use client"
import { Button } from "@/components/ui/button";
import { OrganizationPage } from "@/domains/organization/presentation/components/organization-page";
import { api } from "@/lib/api";

export default function Home() {
  const handleClick  = async()=>{
    try {
      const res = await api.get("/user");
      console.log(res)
    } catch (err:any) {
      console.log('error',err)
    }
  }
  return <>
    <Button onClick={handleClick}>
      Click
    </Button>
    <OrganizationPage/>
      </>
}