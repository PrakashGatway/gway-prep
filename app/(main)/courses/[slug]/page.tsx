import SATMasterclassPage from "@/components/sat-courses/coursesDetail"
import { cachedPortalApiResponse } from "@/app/services/publicContentCache"

export default async function Page({params}){
    const {slug} = await params

    const res = await cachedPortalApiResponse(`/courses/${slug}`)
    const course = res.data.data
   




    return(
        <>
        <SATMasterclassPage CourseDetail = {course} />
        </>
    )
}
