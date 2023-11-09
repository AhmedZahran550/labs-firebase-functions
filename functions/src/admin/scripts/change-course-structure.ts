import coursesService from "../../services/courses-service";


async function main() {
    // get all courses
    // change structure for each course and update
    const coursesSnapshot = await coursesService.getAll();
    coursesSnapshot.docs.forEach(async (doc) => {
        doc.ref.update({
            //todo add updated sctructure
        })
    })
}

main();