const validateDifficulty = ["Easy","Medium","Hard"]

const validateTask = (req, res, next) => {
  if (!req.body.title || req.body.title.trim() === "") {
    return res.status(400).json({
      message: "Title is required"
    });
  }
	if (req.body.difficulty && !validateDifficulty.includes(req.body.difficulty)){
	return res.status(400).json({
      message: "Enter a valid difficulty"
});
}
  next();
};


module.exports = validateTask;