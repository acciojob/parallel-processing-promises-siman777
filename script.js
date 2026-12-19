//your JS code here. If required.
const output = document.getElementById("output");
const btn = document.getElementById("download-images-button");
const loading=document.querySelector("#loading");
const err=document.querySelector("#error");

const images = [
  { url: "https://picsum.photos/id/237/200/300" },
  { url: "https://picsum.photos/id/238/200/300" },
  { url: "https://picsum.photos/id/239/200/300" },
];

async function getData(url) {
  try {
    const res = await fetch(url);

    if (!res.ok) {
      throw new Error(`Failed to download image: ${url} (HTTP ${res.status})`);
    }

    return await res.blob();

  } catch (error) {
    throw error;
  }
}

async function start() {
  try {
    loading.hidden = false;
    err.textContent = "";

    const imageArr = await Promise.all(
      images.map((obj) => {
        return getData(obj.url);
      })
    );

    console.log(imageArr);

    imageArr.forEach((blob) => {
      const newImg = document.createElement("img");
      newImg.src = URL.createObjectURL(blob);
      output.appendChild(newImg);
    });

  } catch (error) {
    const message = document.createElement("h2");

    message.textContent = `Image download failed: ${error.message}`;

    err.appendChild(message);

  } finally {
    loading.hidden = true;
  }
}

start();