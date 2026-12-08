
mainCode()

async function mainCode() {
    const plants = await fetchData()
    afficherLesCartes(plants,plants)
    rechercherPlante(plants)
    filtrerParCategorie(plants)
    sortPlants(plants)
    ajouterNouvellePlante(plants)
    buttonEvents(plants)
    confirmerModification(plants)

}

async function fetchData() {
    const rsp = await fetch("plants.json")
    const data = await rsp.json()
    const plants = data.plants
    return plants
}

function afficherLesCartes(plants,ph) {
    const plantsContainer = document.getElementById("plants-container")
    plantsContainer.innerHTML = ``
    // creation et append
    plants.forEach(plant => {
        let carte = document.createElement('div')
        carte.className = 'col-12 md:col-6 xl:col-4'
        let box = document.createElement("div")
        box.className = 'card h-100 shadow-sm'
        let img = document.createElement('img')
        img.src = `${plant.image}`
        img.className = 'card-img-top object-fit-cover'
        img.height = '150'
        img.alt = `${plant.name}`
        let body = document.createElement('div')
        body.className = 'card-body'
        let title = document.createElement("div")
        title.className = 'd-flex justify-content-between'
        let plantName = document.createElement('h4')
        plantName.innerText = `${plant.name}`
        let plantType = document.createElement("span")
        plantType.className = 'badge badge-outline'
        plantType.innerText = `${plant.category}`
        let scienceName = document.createElement('small')
        scienceName.className = 'fg-secondary'
        scienceName.innerText = `${plant.scientificName}`
        let stats = document.createElement('div')
        stats.className = 'd-flex justify-content-between mt-2'
        let statsUnits = document.createElement('small')
        statsUnits.innerHTML = `<strong>${plant.quantity} unités</strong>`
        let statsPrice = document.createElement('small')
        statsPrice.className = 'text-end'
        statsPrice.innerHTML = `Price / unit<br><strong class="fg-success">${plant.price} DH</strong>`
        let buttons = document.createElement('div')
        buttons.className = 'd-flex gap-2 mt-3'
        let buttonEdit = document.createElement('button')
        buttonEdit.className = 'boutonModifier btn-outline theme-secondary btn-sm flex-fill'
        buttonEdit.setAttribute('data-id', `${plant.id}`)
        buttonEdit.setAttribute('type', 'button')
        buttonEdit.setAttribute("data-bs-toggle", 'dialog')
        buttonEdit.setAttribute("data-bs-target", '#modifyPlantDialog')
        buttonEdit.textContent = '✎ Modifier'
        let buttonDelete = document.createElement('button')
        buttonDelete.className = 'boutonSupprimer btn-subtle theme-danger btn-sm'
        buttonDelete.setAttribute('data-id', `${plant.id}`)
        buttonDelete.setAttribute('type', 'button')
        buttonDelete.textContent = 'Supprimer'
        let badgeStock = document.createElement("span")
        if (plant.quantity <= 5) {
            badgeStock.className = `badge badge-subtle theme-warning`
            badgeStock.textContent = `Stock critique`
        } else {
            badgeStock.className = `badge badge-subtle theme-success`
            badgeStock.textContent = `En stock`
        }
        buttons.append(buttonEdit, buttonDelete)
        stats.append(statsUnits, statsPrice)
        title.append(plantName, badgeStock, plantType)
        body.append(title, scienceName, stats, buttons)
        box.append(img, body)
        carte.append(box)
        plantsContainer.append(carte)
    })
    afficherKPIS(ph)

}

function afficherKPIS(plants) {
    const totalPlants = document.getElementById("total-plants")
    const totalStock = document.getElementById("total-stock")
    const totalValue = document.getElementById("total-value")
    const totalPlantsInventory = document.getElementById("inventaire-total-plantes")

    const totalPlantsSet = new Set(plants.map(ele => ele.id))


    totalPlants.innerText = `${totalPlantsSet.size} plantes uniques`
    totalPlantsInventory.innerText = `${totalPlantsSet.size} plantes`
    totalStock.innerText = `${plants.reduce((acc, ele) => acc + ele.quantity, 0)} unités`
    totalValue.innerText = `${plants.reduce((acc, ele) => acc + (ele.quantity * ele.price), 0).toLocaleString()} DH`

}

function rechercherPlante(plants) {
    const searchBarPlants = document.getElementById("search-bar-plants")
    const plantsContainer = document.getElementById("plants-container")
    searchBarPlants.addEventListener("keyup", event => {
        const plantesRechercher = plants.filter(plant => plant.name.toLowerCase().includes(event.target.value.toLowerCase()) || plant.scientificName.toLowerCase().includes(event.target.value.toLowerCase()))
        if (plantesRechercher.length == 0) { plantsContainer.innerHTML = `<h1>Aucune plante trouver !</h1>` } else { afficherLesCartes(plantesRechercher,plants) }

    })
}

function filtrerParCategorie(plants) {
    const categorySelect = document.getElementById("filtre-categorie")
    categorySelect.addEventListener("change", event => {
        const plantesDeCategorie = plants.filter(plant => plant.category == event.target.value)
        if (event.target.value == 'Tous') { afficherLesCartes(plants,plants) } else { afficherLesCartes(plantesDeCategorie,plants) }
    })
}

function ajouterNouvellePlante(plants) {
    const formNewPlant = document.forms["ajouter-plante"]
    const regexNom = /^.{6,}$/;
    var acc = 121
    formNewPlant.addEventListener("submit", event => {
        event.preventDefault()
        let id = `plt-${acc}`
        let name = event.target.ajoutNom.value
        let scientificName = event.target.ajoutScience.value
        let category = event.target.ajoutCategory.value
        let exposition = event.target.ajoutExposition.value
        let watering = event.target.ajoutArrosage.value
        let quantity = Number(event.target.ajoutQuantity.value)
        let price = Number(event.target.ajoutPrix.value)
        let image = event.target.ajoutImage.value
        if (image == '') { image = 'image_placeholder.jpg' }
        if (!regexNom.test(name) || !regexNom.test(scientificName)) { window.alert("Les noms doivent comporter 5+ caractères !!") } else {
            plants.unshift({ id, name, scientificName, category, exposition, watering, quantity, price, image })
            acc++
            setTimeout(window.alert("Plante ajouter avec succés"))
            event.target.reset()
            document.getElementById("newPlantDialog").close()
            afficherLesCartes(plants,plants)
        }

    })

}

function sortPlants(plants) {
    const sortSelect = document.getElementById("trier-plantes")
    sortSelect.addEventListener("change", event => {
        const selected = event.target.value
        switch (selected) {
            case 'Sans tri':
                afficherLesCartes(plants.sort((a, b) => a.id.localeCompare(b.id)),plants)
                break;
            case 'Nom A-Z':
                afficherLesCartes(plants.sort((a, b) => a.name.localeCompare(b.name)),plants)
                break;
            case 'Nom Z-A':
                afficherLesCartes(plants.sort((a, b) => b.name.localeCompare(a.name)),plants)
                break;
            case 'Prix croissant':
                afficherLesCartes(plants.sort((a, b) => a.price - b.price),plants)
                break;
            case 'Prix décroissant':
                afficherLesCartes(plants.sort((a, b) => b.price - a.price),plants)
                break;
            case 'Stock croissant':
                afficherLesCartes(plants.sort((a, b) => a.quantity - b.quantity),plants)
                break;
            case 'Stock décroissant':
                afficherLesCartes(plants.sort((a, b) => b.quantity - a.quantity),plants)
                break;
        }
    })
}

function buttonEvents(plants) {
    const plantsContainer = document.getElementById("plants-container")
    const modifyPlantModalForm = document.forms["modifier-plante"]
    plantsContainer.addEventListener("click", event => {
        if (event.target.className.includes("boutonSupprimer")) {
            const indexOfPlantToDelete = plants.indexOf(plants.find(ele => ele.id == event.target.dataset.id))
            if (confirm("Confirmer suppression ?")) {
                plants.splice(indexOfPlantToDelete, 1)
                afficherLesCartes(plants,plants)
            }
        }
        if (event.target.className.includes("boutonModifier")) {
            const plantToModify = plants.find(ele => ele.id == event.target.dataset.id)

            const id = plantToModify.id
            const name = plantToModify.name
            const scientificName = plantToModify.scientificName
            const category = plantToModify.category
            const exposition = plantToModify.exposition
            const watering = plantToModify.watering
            const quantity = plantToModify.quantity
            const price = plantToModify.price
            let image = ''
            if (plantToModify.image) { image = plantToModify.image }

            idBadge.innerText = `id: ${id}`
            idBadge.dataset.id = id
            modifyPlantModalForm.modifierNom.value = name
            modifyPlantModalForm.modifierScience.value = scientificName
            modifyPlantModalForm.modifierCategory.value = category
            modifyPlantModalForm.modifierExposition.value = exposition
            modifyPlantModalForm.modifierArrosage.value = watering
            modifyPlantModalForm.modifierQuantity.value = quantity
            modifyPlantModalForm.modifierPrix.value = price
            modifyPlantModalForm.modifierImage.value = image



        }

    })
}

function confirmerModification(plants) {

    const modifyForm = document.forms["modifier-plante"]
    modifyForm.addEventListener("submit", event => {
        event.preventDefault()
        if (confirm("Confimer la modification ?")) {
            const plantToModify = plants.find(ele => ele.id == idBadge.dataset.id)
            const newPlantModification = {
                id: plantToModify.id,
                name: modifyForm.modifierNom.value,
                scientificName: modifyForm.modifierScience.value,
                category: modifyForm.modifierCategory.value,
                exposition: modifyForm.modifierExposition.value,
                watering: modifyForm.modifierArrosage.value,
                quantity: Number(modifyForm.modifierQuantity.value),
                price: Number(modifyForm.modifierPrix.value),
                image: modifyForm.modifierImage.value
            }


            plants.splice(plants.findIndex(ele => ele.id == plantToModify.id), 1, newPlantModification)

            setTimeout(alert("Plante modifier avec succés"))
            afficherLesCartes(plants,plants)

            modifyPlantDialog.close()


        }
    })

}



