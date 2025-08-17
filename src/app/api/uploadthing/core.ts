import { stackServerApp } from "@/stack";
import { createUploadthing, type FileRouter } from "uploadthing/next";

const f = createUploadthing();

// FileRouter for your app, can contain multiple FileRoutes
export const ourFileRouter = {
  // Define as many FileRoutes as you like, each with a unique routeSlug
  postImage: f({
    image: {
      maxFileSize: "4MB",
      maxFileCount: 1,
    },
  })
    // Set permissions and file types for this FileRoute
    .middleware(async ({ req }) => {
      try {
        console.log("Middleware: Starting user authentication...");
        
        // This code runs on your server before upload
        const user = await stackServerApp.getUser();
        
        console.log("Middleware: User check result:", user ? "User found" : "No user");
        
        // If you throw, the user will not be able to upload
        if (!user) {
          console.error("Middleware: User not authenticated");
          throw new Error("Unauthorized - Please log in to upload images");
        }
        
        console.log("Middleware: User authenticated with ID:", user.id);
        
        // Whatever is returned here is accessible in onUploadComplete as `metadata`
        return { userId: user.id };
      } catch (error) {
        console.error("Middleware error:", error);
        throw error;
      }
    })
    .onUploadComplete(async ({ metadata, file }) => {
      try {
        console.log("onUploadComplete: Starting...");
        console.log("onUploadComplete: metadata:", metadata);
        console.log("onUploadComplete: file object:", file);
        console.log("onUploadComplete: file.url:", file.url);
        
        // Ensure we have the required data
        if (!metadata?.userId) {
          throw new Error("User ID missing from metadata");
        }
        
        if (!file?.url) {
          throw new Error("File URL missing from upload result");
        }
        
        console.log("Upload complete for userId:", metadata.userId);
        console.log("File URL:", file.url);
        
        // Return the file URL - UploadThing uses file.url, not file.ufsUrl
        return { 
          fileUrl: file.url,
          userId: metadata.userId 
        };
      } catch (error) {
        console.error("Error in onUploadComplete:", error);
        throw error;
      }
    }),
} satisfies FileRouter;

export type OurFileRouter = typeof ourFileRouter;