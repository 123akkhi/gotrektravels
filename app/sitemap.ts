import { MetadataRoute } from 'next'

// Add this line here:
export const dynamic = 'force-static'
 
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://gotrektravels.com'
  return [
    { url: baseUrl, lastModified: new Date() },
    { url: `${baseUrl}/expeditions/adi-kailash`, lastModified: new Date() },
    { url: `${baseUrl}/expeditions/om-parvat`, lastModified: new Date() },
    { url: `${baseUrl}/expeditions/mansarovar`, lastModified: new Date() },
    { url: `${baseUrl}/expeditions/darma-valley`, lastModified: new Date() },
    { url: `${baseUrl}/contact`, lastModified: new Date() },
  ]
}