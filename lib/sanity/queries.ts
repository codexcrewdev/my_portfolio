
export const FEATURED_PROJECTS_QUERY = `
  *[_type == "project" && featured == true]
  | order(order asc) {
    _id,
    title,
    "slug": slug.current,
    shortDescription,
    coverImage,
    role,
    stack,
    type,
    industry,
    highlights,
    deliverables,
    challenge,
    approach,
    result,
    liveUrl,
    featured,
    order
  }
`;

export const ALL_PROJECTS_QUERY = `
  *[_type == "project"]
  | order(order asc) {
    _id,
    title,
    "slug": slug.current,
    shortDescription,
    coverImage,
    role,
    stack,
    type,
    industry,
    highlights,
    deliverables,
    challenge,
    approach,
    result,
    liveUrl,
    featured,
    order
  }
`;

export const SINGLE_PROJECT_QUERY = `
  *[_type == "project" && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
    shortDescription,
    coverImage,
    role,
    stack,
    type,
    industry,
    highlights,
    deliverables,
    challenge,
    approach,
    result,
    liveUrl
  }
`;
