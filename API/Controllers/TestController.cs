using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TestController : ControllerBase
{
    [HttpGet("public")]
    public ActionResult Public()
    {
        return Ok("This endpoint is public");
    }

    [Authorize]
    [HttpGet("protected")]
    public ActionResult Protected()
    {
        return Ok("You are authenticated");
    }

    [Authorize(Roles = "Admin")]
    [HttpGet("admin")]
    public ActionResult AdminOnly()
    {
        return Ok("Admin access granted");
    }
}