fetch('data/posts.json')
    .then(response => response.json())
    .then(data => {
        document.querySelector('body').innerHTML =
            `<p>Name: ${data[0].title}</p>
             <p>Age: ${data[1].description}</p>`;
    })
    .catch(error => console.error(error));
