const { exec } = require("child_process")

exports.extractVideo = async (req, res) => {
  try {
    const { url } = req.body

    if (!url) {
      return res.status(400).json({
        success: false,
        message: "URL required",
      })
    }

    exec(
      `yt-dlp -j "${url}"`,
      {
        maxBuffer: 1024 * 1024 * 20,
      },
      (error, stdout, stderr) => {
        if (error) {
          console.log(stderr)

          return res.status(500).json({
            success: false,
            message: "Extraction failed",
          })
        }

        const data = JSON.parse(stdout)

        const formats = data.formats
          .filter((f) => f.url)
          .map((f) => ({
            formatId: f.format_id,
            quality:
              f.format_note ||
              f.height ||
              "unknown",
            ext: f.ext,
            url: f.url,
          }))

        return res.json({
          success: true,
          title: data.title,
          thumbnail: data.thumbnail,
          duration: data.duration,
          formats,
        })
      }
    )
  } catch (err) {
    console.log(err)

    return res.status(500).json({
      success: false,
      message: "Server error",
    })
  }
}
