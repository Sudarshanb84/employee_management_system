
using Dapper;
using EmployeeManagement.API.Data;
using EmployeeManagement.API.Models;
using EmployeeManagement.API.Repository.Interface;


namespace EmployeeManagement.API.Repository.Implementation
{
    public class EmployeeRepository : IEmployeeRepository
    {
        private readonly DapperContext _context;


        public EmployeeRepository(DapperContext context)
        {
            _context = context;
        }


        public async Task<IEnumerable<Employee>> GetAllAsync()
        {
            var query = "SELECT * FROM Employees";
            using (var connection = _context.CreateConnection())
            {
                return await connection.QueryAsync<Employee>(query);
            }
        }
       

        public async Task<Employee?> GetByIdAsync(int id)
        {
            var query = "SELECT * FROM Employees WHERE Id = @Id";
            using (var connection = _context.CreateConnection())
            {
                return await connection.QuerySingleOrDefaultAsync<Employee>(query, new { Id = id });
            }
        }


        public async Task<int> AddAsync(Employee employee)
        {
            var query = @"INSERT INTO Employees (FullName, Email, Salary, Department)
VALUES (@FullName, @Email, @Salary, @Department)";
            using (var connection = _context.CreateConnection())
            {
                return await connection.ExecuteAsync(query, employee);
            }
        }


        public async Task<int> UpdateAsync(Employee employee)
        {
            var query = @"UPDATE Employees
SET FullName=@FullName, Email=@Email, Salary=@Salary, Department=@Department
WHERE Id=@Id";
            using (var connection = _context.CreateConnection())
            {
                return await connection.ExecuteAsync(query, employee);
            }
        }


        public async Task<int> DeleteAsync(int id)
        {
            var query = "DELETE FROM Employees WHERE Id=@Id";
            using (var connection = _context.CreateConnection())
            {
                return await connection.ExecuteAsync(query, new { Id = id });
            }
        }
    }
}  