using Scalar.AspNetCore;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddOpenApi();
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAngularApp", policy =>
    {
        policy.AllowAnyOrigin()
              .AllowAnyMethod()
              .AllowAnyHeader();
    });
});

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
    app.MapScalarApiReference();
}

app.UseCors("AllowAngularApp");
app.UseHttpsRedirection();

// Calculator endpoints
app.MapPost("/api/calculator/calculate", (CalculationRequest request) =>
{
    try
    {
        double result = request.Operation switch
        {
            "add" => request.First + request.Second,
            "subtract" => request.First - request.Second,
            "multiply" => request.First * request.Second,
            "divide" => request.Second != 0 ? request.First / request.Second : throw new InvalidOperationException("Division by zero"),
            _ => throw new InvalidOperationException("Unknown operation")
        };
        return Results.Ok(new CalculationResponse { Result = result });
    }
    catch (Exception ex)
    {
        return Results.BadRequest(new CalculationResponse { Error = ex.Message });
    }
})
.WithName("Calculate")
.WithOpenApi();

app.Run();

record CalculationRequest
{
    public double First { get; set; }
    public double Second { get; set; }
    public required string Operation { get; set; }
}

record CalculationResponse
{
    public double Result { get; set; }
    public string? Error { get; set; }
}
