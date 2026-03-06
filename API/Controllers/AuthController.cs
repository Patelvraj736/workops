using API.Data;
using API.DTOs;
using API.Entities;
using API.Services;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Cryptography;
using System.Text;

namespace API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    DataContext _context;
    JwtService _jwtService;

    public AuthController(DataContext context, JwtService jwtService)
    {
        _context = context;
        _jwtService = jwtService;
    }

   [HttpPost("register")]
public async Task<ActionResult> Register(RegisterDto registerDto)
{
    if (await _context.Users.AnyAsync(x => x.Email == registerDto.Email))
        return BadRequest(new { message = "Email already exists" });

    using var hmac = new HMACSHA512();

    var user = new User
    {
        Username = registerDto.Username,
        Email = registerDto.Email,
        Role = registerDto.Role,
        PasswordHash = hmac.ComputeHash(Encoding.UTF8.GetBytes(registerDto.Password)),
        PasswordSalt = hmac.Key
    };

    _context.Users.Add(user);
    await _context.SaveChangesAsync();

    return Ok(new { message = "User registered successfully" });
}

    [HttpPost("login")]
    public async Task<ActionResult> Login(LoginDto loginDto)
    {
        var user = await _context.Users
            .SingleOrDefaultAsync(x => x.Email == loginDto.Email);

        if (user == null)   
            return Unauthorized("Invalid email or password");

        using var hmac = new HMACSHA512(user.PasswordSalt);
        var computedHash = hmac.ComputeHash(
            Encoding.UTF8.GetBytes(loginDto.Password)
        );

        for (int i = 0; i < computedHash.Length; i++)
        {
            if (computedHash[i] != user.PasswordHash[i])
                return Unauthorized("Invalid email or password");
        }

        var token = _jwtService.CreateToken(user);

        return Ok(new
        {
            token,
            username = user.Username,
            email = user.Email,
            role = user.Role
        });
    }
}