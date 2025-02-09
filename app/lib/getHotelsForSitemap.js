import { BASEURL } from "@/Constant";

export default async function getHotelForSitemap() {
    // console.log(props)
    const result = await fetch(`${BASEURL}/user/all-hotels`,
        {
            next:{
                revalidate: 5,
            }
        }
    )

    if (!result.ok) {
        throw new Error("There was an error fetching hotel for sitemap")
    }
    return result.json();
}