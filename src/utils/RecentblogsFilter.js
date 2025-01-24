
// Function to get the last 7 articles
export const getRecentArticles = (blogs) => {
  return blogs
    .sort((a, b) => new Date(b.publishDate) - new Date(a.publishDate)) // Sort by publishDate (descending)
    .slice(1, 5); // Get the last 7 articles
};




