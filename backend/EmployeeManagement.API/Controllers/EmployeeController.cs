using EmployeeManagement.API.Models;
using EmployeeManagement.API.Repository.Interface;
using Microsoft.AspNetCore.Mvc;


namespace EmployeeManagement.API.Controllers
{
[Route("api/[controller]")]
[ApiController]
public class EmployeeController : ControllerBase
{
private readonly IEmployeeRepository _repo;


public EmployeeController(IEmployeeRepository repo)
{
_repo = repo;
}


[HttpGet]
public async Task<IActionResult> GetAll()
{
var employees = await _repo.GetAllAsync();
return Ok(employees);
}


[HttpGet("{id}")]
public async Task<IActionResult> GetById(int id)
{
var employee = await _repo.GetByIdAsync(id);
if (employee == null) return NotFound();
return Ok(employee);
}


[HttpPost]
public async Task<IActionResult> Create(Employee employee)
{
await _repo.AddAsync(employee);
return Ok("Employee added successfully");
}


[HttpPut]
public async Task<IActionResult> Update(Employee employee)
{
await _repo.UpdateAsync(employee);
return Ok("Employee updated successfully");
}


[HttpDelete("{id}")]
public async Task<IActionResult> Delete(int id)
{
await _repo.DeleteAsync(id);
return Ok("Employee deleted successfully");
}
}
}