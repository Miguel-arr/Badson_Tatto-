import { groq } from 'next-sanity';

// Todos los items del portafolio, ordenados por fecha
export const portfolioQuery = groq`
  *[_type == "portfolio"] | order(publishedAt desc) {
    _id,
    title,
    category,
    featured,
    "src": image.asset->url,
    "images": images[].asset->url,
    "videoUrl": video.asset->url,
    publishedAt
  }
`;

// Solo los destacados para la homepage (máximo 6)
export const featuredPortfolioQuery = groq`
  *[_type == "portfolio" && featured == true] | order(publishedAt desc)[0...6] {
    _id,
    title,
    category,
    "src": image.asset->url,
    "images": images[].asset->url,
    "videoUrl": video.asset->url
  }
`;
