
function debounce(func, delay) { 
    let timeout; 
    return function(...args) { 
        clearTimeout(timeout); 
        timeout = setTimeout(()=> { 
            func.apply(this, args)
        }, delay)
    }
}


function searchQuery(query) { 
    console.log("Searching for:", query)
}

const dsearch = debounce(searchQuery, 100)

dsearch("Hello")
dsearch("Hello, ")
dsearch("Hello world")
dsearch("Hello one")
