using API.Entities;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace API.Services;

public class JwtService
{
    IConfiguration _config;

    public JwtService(IConfiguration config)
    {
        _config = config;
    }

public string CreateToken(User user)
{
    var jwtSettings = _config.GetSection("Jwt");

    var keyString = jwtSettings["Key"];
    if (string.IsNullOrEmpty(keyString))
        throw new Exception("JWT Key is missing in configuration");

    var key = new SymmetricSecurityKey(
        Encoding.UTF8.GetBytes(keyString)
    );

    var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha512Signature);

    var claims = new List<Claim>
    {
        new Claim(JwtRegisteredClaimNames.Sub, user.Id.ToString()),
        new Claim(JwtRegisteredClaimNames.UniqueName, user.Username),
        new Claim(JwtRegisteredClaimNames.Email, user.Email),
        new Claim(ClaimTypes.Role, user.Role)
    };

    var token = new JwtSecurityToken(
        issuer: jwtSettings["Issuer"],
        audience: jwtSettings["Audience"],
        claims: claims,
        expires: DateTime.UtcNow.AddHours(6),
        signingCredentials: creds
    );

    return new JwtSecurityTokenHandler().WriteToken(token);
}
}