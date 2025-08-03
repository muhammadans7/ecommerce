const { Product } = require('./product');

async function filtering(category, query) {
    
    if (Object.getPrototypeOf(query) === null && Object.keys(query).length === 0) {
        
        const product = await Product
            .find({ category: category })
            .select({ title: 1, price: 1, isAvailable: 1, size: 1 });

        return product;
    }

    else {
        
        const { isAvailable, minPrice, maxPrice, length } = query;

        const baseFilter = { category: category };
        const isAvailableFilter = { isAvailable: "true" };

        let combinedFilter = {};
        let filter = {};

        if (isAvailable) {
            
            filter.isAvailable = isAvailable === 'true';
            combinedFilter = { ...baseFilter, ...filter };
        }

        if (minPrice || maxPrice) {
            
            filter.price = {};

            if (minPrice) filter.price.$gte = parseFloat(minPrice);
            if (maxPrice) filter.price.$lte = parseFloat(maxPrice);

            combinedFilter = { ...baseFilter, ...isAvailableFilter, ...filter };

        }

        if (length) {

            const data = query;

            let sizeFilter = {};

            if (category === 'Chains' || category === 'Pendants' ||
                category === 'Bracelets' || category === 'Bracelets - Essential') {
                
                sizeFilter = lengthFilter(data);
            }

            else if (category === 'Rings')
                sizeFilter = ringsLengthFilter(data);

            else if (category === 'Clothing')
                sizeFilter = clothsSizeFilter(data);


            combinedFilter = { ...baseFilter, ...isAvailableFilter, ...filter, ...sizeFilter };
                
 

        }

        const product = await Product
            .find(combinedFilter)
            .select({ title: 1, price: 1, isAvailable: 1, size: 1 });
        

        return product;
    }
}



function ringsLengthFilter(query) {


    let filter = {};

    if (typeof query.length === 'string') {
        
        filter.size = `${query.length} / US ${(query.length) - 10}`;

        return filter;
    }

    if (typeof query.length === 'object') {
        
        let sizeFilters = query.length.map((x) => `${x} / US ${(x) - 10}`);

        const sizeFilter = { size: { $in: sizeFilters } };

        return sizeFilter;
    }
    else
        return filter;
    

}

function clothsSizeFilter(query) {

    let filter = {};

    if (typeof query.length === 'string') {
        
        filter.size = query.length;

        return filter;
    }

    if (typeof query.length === 'object') {
        
        let sizeFilters = query.length.map((x) => x);

        const sizeFilter = { size: { $in: sizeFilters } };

        return sizeFilter;
    }

    else
        return filter;
    

}
function lengthFilter(query) {

    let filter = {};

    if (typeof query.length === 'string') {
        
        filter.size = `${query.length}in`;

        return filter;
    }
    
    if (typeof query.length === 'object') {
        
        let sizeFilters = query.length.map((x) => `${x}in`);

        const sizeFilter = { size: { $in: sizeFilters } };

        return sizeFilter;
    }

    else
        return filter;

    
}



exports.filters = filtering;