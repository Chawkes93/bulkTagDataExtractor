function getTagIds() {
  
    let tagObj = []
    
    let allTags = apiRequest(tagsEndpoint,'v3',apikey,'GET')
    let vendorNames = apiRequest(tagVendorsEndpoint,'v3',apikey,'GET')
    let categoryNames = apiRequest(tagCategoriesEndpoint,'v3',apikey,'GET')

    let filteredTags = allTags.filter(tag => tagsList.includes(tag.name))

    filteredTags.sort((a, b) => {
        if (a.name < b.name) return -1;
        if (a.name > b.name) return 1;
        return 0;
        }
    );

    filteredTags.forEach((tag) => tagObj.push(
        {
        'name': tag.name,
        'vendor': tag.tagVendorId,
        'category': tag.tagCategoryId,
        'id': tag.id

        }
        ))
    
    function idMapping (objId, tagData) {
        if (tagData === 'vendor') {
            return vendorNames.filter(tag => tag.id === objId)[0].name
        }

        if (tagData === 'category') {
            return categoryNames.filter(tag => tag.id === objId)[0].category
        }
    }    

    tagObj.forEach(tag => {
        tag.vendor = idMapping(tag.vendor,'vendor')
        tag.category = idMapping(tag.category,'category')
    }
    )

    const numRows = tagObj.length

    columnsToClear.forEach(col => {
        TagSheet.getRange(startRow,col,TagSheet.getLastRow()-1).clearContent
    })

    // Build column arrays
    const colA = tagObj.map(tag => [tag.name]);
    const colB = tagObj.map(tag => [tag.vendor]);
    const colC = tagObj.map(tag => [tag.category]);
    const colE = tagObj.map(tag => [tag.id]);

    // Write to columns individually
    TagSheet.getRange(startRow, 1, numRows, 1).setValues(colA); // A
    TagSheet.getRange(startRow, 2, numRows, 1).setValues(colB); // B
    TagSheet.getRange(startRow, 3, numRows, 1).setValues(colC); // C
    TagSheet.getRange(startRow, 5, numRows, 1).setValues(colE); // E

}
