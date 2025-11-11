
using EmployeeManagement.API.Data;
using EmployeeManagement.API.Repository.Implementation;
using EmployeeManagement.API.Repository.Interface;


var builder = WebApplication.CreateBuilder(args);


// Add CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowNextJsApp",
        policy =>
        {
            policy.WithOrigins("http://localhost:3000") // your frontend
                  .AllowAnyHeader()
                  .AllowAnyMethod();
        });
});

// Add services
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();


// Dapper context & DI
builder.Services.AddSingleton<DapperContext>();
builder.Services.AddScoped<IEmployeeRepository, EmployeeRepository>();


var app = builder.Build();


// Enable CORS before MapControllers
app.UseCors("AllowNextJsApp");


if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

  
app.UseAuthorization();
app.MapControllers();
app.Run();
