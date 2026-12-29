/* GET homepage */
const index = (req, res) => {
 res.render('index', { title: 'Weblance' });
};

module.exports = {
 index
};