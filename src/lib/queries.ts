export const showsQuery = `*[_type == "show"] | order(date asc) {
  _id, title, date, city, state, venue, status, ticketUrl
}`;

export const pressKitQuery = `*[_type == "pressKit"][0] {
  _id, title,
  "fileUrl": file.asset->url,
  "images": images[].asset->url
}`;

export const tracksQuery = `*[_type == "track"] | order(releaseDate desc) {
  _id, title, spotifyUrl, youtubeUrl, releaseDate,
  "coverUrl": cover.asset->url
}`;

export const galleriesQuery = `*[_type == "photoGallery"] | order(date desc) {
  _id, title, date,
  "photos": photos[].asset->url
}`;

export const videosQuery = `*[_type == "video"] {
  _id, title, url, category
}`;
