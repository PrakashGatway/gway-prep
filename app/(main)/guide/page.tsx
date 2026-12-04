import { cachedSiteApiResponse } from "@/app/services/publicContentCache";
import GuidePage from "@/components/guide";
import RecentTestBlogs from "@/components/recent-test-blogs";




export default async function Page({ searchParams }) {

    const  params  = await searchParams

    const page = Number(params?.page || 1)
    const search = params?.search || "";
    const category = params?.category || "";


    const query = {
        page : page,
        search : search,
        category : category
    }
    



    const [allGuides, allCategory, totalGuides] = await Promise.all([
        // Current filtered/paginated guides
        cachedSiteApiResponse("/articles", query),

        // Categories
        cachedSiteApiResponse("/article-category"),

        // Always get the complete total
        cachedSiteApiResponse("/articles", { page: 1, limit: 1 }),
    ]);




    return (
        <>
            <GuidePage allGuides={allGuides.data} allCategory= {allCategory.data} totalGuides={totalGuides.data?.pagination?.total || 0} />
            <RecentTestBlogs source={category} />
        </>
    )
}
