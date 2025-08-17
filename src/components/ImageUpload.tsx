import { OurFileRouter } from "@/app/api/uploadthing/core";
import { UploadDropzone } from "@uploadthing/react";
import { XIcon } from "lucide-react";
import React from "react";

interface ImageUploadProps {
  onChange: (url: string) => void;
  value: string;
  endpoint: "postImage";
}

function ImageUpload({ endpoint, onChange, value }: ImageUploadProps) {
  if (value) {
    return (
      <div className="relative w-40 h-40">
        <img
          src={value}
          alt="Upload"
          className="rounded-md w-full h-full object-cover"
        />
        <button
          onClick={() => onChange("")}
          className="absolute top-0 right-0 p-1 bg-red-500 rounded-full shadow-sm"
          type="button"
        >
          <XIcon className="h-4 w-4 text-white" />
        </button>
      </div>
    );
  }

  return (
    <div className="w-full flex items-center justify-center">
      <UploadDropzone<OurFileRouter, "postImage">
        endpoint={endpoint}
        onClientUploadComplete={(res) => {
          console.log("Upload complete - Full response:", res);
          
          if (res && res.length > 0) {
            const uploadedFile = res[0];
            console.log("First file object:", uploadedFile);
            console.log("Available properties:", Object.keys(uploadedFile));
            
            // Check for the URL in the response
            const fileUrl = uploadedFile.url;
            
            if (fileUrl) {
              console.log("Using file URL:", fileUrl);
              onChange(fileUrl);
            } else {
              console.error("No URL found in response:", uploadedFile);
              alert("Upload completed but no URL was returned");
            }
          } else {
            console.error("No files in response");
            alert("Upload completed but no files were returned");
          }
        }}
        onUploadError={(error: Error) => {
          console.error("Upload error:", error);
          console.error("Error details:", {
            name: error.name,
            message: error.message,
            stack: error.stack
          });
          alert(`Upload failed: ${error.message}`);
        }}
        onUploadBegin={(name) => {
          console.log("Upload started for file:", name);
        }}
        onUploadProgress={(progress) => {
          console.log("Upload progress:", progress);
        }}
        config={{
          mode: "auto",
        }}
        appearance={{
          button: "ut-ready:bg-green-500 ut-uploading:cursor-not-allowed ut-uploading:bg-green-500/50",
          container: "w-max flex-col rounded-md border-2 border-dashed border-gray-300 p-6",
          allowedContent: "text-sm text-gray-500",
        }}
      />
    </div>
  );
}

export default ImageUpload;