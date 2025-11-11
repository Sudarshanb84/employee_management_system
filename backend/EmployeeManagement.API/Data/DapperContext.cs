
using Microsoft.Data.SqlClient;
using System.Data;


namespace EmployeeManagement.API.Data
{
public class DapperContext
{
private readonly IConfiguration _configuration;
private readonly string _connectionString= string.Empty; 


public DapperContext(IConfiguration configuration)
{
_configuration = configuration;
_connectionString = _configuration.GetConnectionString("DefaultConnection");
}


public IDbConnection CreateConnection()
=> new SqlConnection(_connectionString);
}
}
