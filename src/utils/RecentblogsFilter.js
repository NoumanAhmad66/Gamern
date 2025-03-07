// Function to get the last 7 articles
export const getRecentArticles = (blogs) => {
  return blogs
    .sort((a, b) => new Date(b.date) - new Date(a.date)) // Sort by publishDate (descending)
    .slice(1, 5); // Get the last 7 articles
};
