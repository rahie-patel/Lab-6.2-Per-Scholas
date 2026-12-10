//create interface for product 
interface product {
    id: number;
    name: string;
    price: number;
}

//create array of product interfaces/objects named products
const products: product[] = [
    { id: 1, name: "laptop", price: 1200},
    { id: 2, name: "Headphones", price: 200}
];

//create fetchproductcatalog function using a promise 
export const fetchProductCatalog =   (): Promise<product[]> => {
    return new Promise((resolve,reject) => {
    setTimeout(() => {
        if (Math.random() < 0.8) {
            resolve(products);
        } else {
            reject("Failed to fetch product catalog");
        }
     }, 1000);
    });
};


//create review interface
interface review {
    id: number;
    productId: number;
    rating: number;
    comment: string;
}

//create array of review interfaces/objects named reviews
const reviews: review[] = [
    {id: 1, productId: 1, rating: 4, comment: "Good product!"},
    {id: 2, productId: 2, rating: 2, comment: "Could be much better"}
];



//create fetchProductReviews function using a promise with productId:number as parameter
export const fetchProductReviews = (productId: number): Promise<review[]> => {
    return new Promise((resolve,reject) => {

        //create array productReviews that filters using only productId parameter
        const productReviews = reviews.filter(review => review.productId === productId);

        setTimeout(() => {
            if (Math.random() < 0.8){
                 resolve(productReviews);
            } else{
            reject(`Failed to fetch reviews for product ID ${productId}`);
            }
        }, 1500);
    });
}



//create interface for sales report 
interface SalesReport{
    totalSales: number;
    unitsSold: number;
    averagePrice: number;
}

//create array of sales report interfaces/objects called salesreport 
const salesreport: SalesReport[] = [
    {totalSales: 5, unitsSold: 5, averagePrice: 10},
    {totalSales: 7, unitsSold: 7, averagePrice: 20}
];

//create function fetchSalesReport that fetches salesreport premade array 
export const fetchSalesReport = (): Promise<SalesReport[]> => {
    return new Promise((resolve,reject) => {

        setTimeout(() => {
            if(Math.random() < 0.8){
                resolve(salesreport);
            } else{
                reject("Failed to fetch sales report");
            }
        }, 1000);
    });

}