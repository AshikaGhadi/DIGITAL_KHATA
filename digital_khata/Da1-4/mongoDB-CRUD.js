db.products.insertOne({
    name: "Super-Col Fan",
    price: 1200,
    category: "Electronics",
    inStock: true
});
db.products.findOne({category: "Electronics"});

db.products.updateOnr(
    {name: "Super-Col Fan"},
    {$set:{ price: 1100}}
);

db.products.deleteOne(    {name: "Super-Col Fan"});