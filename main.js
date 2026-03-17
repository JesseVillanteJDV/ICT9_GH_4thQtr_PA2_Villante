//participation
function compute_rank() {
    let math_score = Number (document.getElementById('math_score').value)

    if (math_score >= 95) {
        window.alert('Gold!')}

    if (math_score < 95) {
        window.alert('Silver')}
}