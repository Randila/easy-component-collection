import { createImageUrlBuilder, ImageUrlBuilder } from "@sanity/image-url";
import { client } from "./client";

type imageHandlerProps = {
    imageId : string;
}

const builder = createImageUrlBuilder(client);

export default function imageHandler(imageId : imageHandlerProps){
    const imageUrl = builder.image(imageId);
    return imageUrl;
}