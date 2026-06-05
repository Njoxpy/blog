## errors

## error 1

- before

````js
    const { id } = req.params;

    if (!_id) {
      return res.status(400).json({ message: "Enter valid id" });
    }

    const blog = await Blog.findById({ _id: id });
````

- after

````js
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ message: "Enter valid id" });
    }

    const blog = await Blog.findById({ _id: id });
````
