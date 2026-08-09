using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using EmployeePortal.Api.Data;
using EmployeePortal.Api.DTOs;
using EmployeePortal.Api.Models;

namespace EmployeePortal.Api.Controllers
{
    [Route("api/departments")]
    [ApiController]
    public class DepartmentsController : ControllerBase
    {
        private readonly EmployeeDbContext _context;

        public DepartmentsController(EmployeeDbContext context)
        {
            _context = context;
        }

        // GET: api/departments
        [HttpGet]
        public async Task<ActionResult<IEnumerable<DepartmentDto>>> GetDepartments()
        {
            var departments = await _context.Departments
                .OrderBy(d => d.Id)
                .Select(d => new DepartmentDto
                {
                    Id = d.Id,
                    Name = d.Name
                })
                .ToListAsync();

            return Ok(departments);
        }

        // GET: api/departments/{id}
        [HttpGet("{id}")]
        public async Task<ActionResult<DepartmentDto>> GetDepartment(int id)
        {
            var department = await _context.Departments
                .Where(d => d.Id == id)
                .Select(d => new DepartmentDto
                {
                    Id = d.Id,
                    Name = d.Name
                })
                .FirstOrDefaultAsync();

            if (department == null)
            {
                return NotFound(new { message = $"Department with ID {id} not found." });
            }

            return Ok(department);
        }

        // POST: api/departments
        [HttpPost]
        public async Task<ActionResult<DepartmentDto>> PostDepartment([FromBody] DepartmentDto dto)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            var trimmedName = dto.Name?.Trim() ?? string.Empty;
            if (string.IsNullOrWhiteSpace(trimmedName))
            {
                return BadRequest(new { message = "Department name cannot be empty." });
            }

            var nameExists = await _context.Departments
                .AnyAsync(d => d.Name.ToLower() == trimmedName.ToLower());
            if (nameExists)
            {
                return BadRequest(new { message = $"A department named '{trimmedName}' already exists." });
            }

            var department = new Department
            {
                Name = trimmedName
            };

            _context.Departments.Add(department);
            await _context.SaveChangesAsync();

            var responseDto = new DepartmentDto
            {
                Id = department.Id,
                Name = department.Name
            };

            return CreatedAtAction(nameof(GetDepartment), new { id = department.Id }, responseDto);
        }

        // PUT: api/departments/{id}
        [HttpPut("{id}")]
        public async Task<IActionResult> PutDepartment(int id, [FromBody] DepartmentDto dto)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            var trimmedName = dto.Name?.Trim() ?? string.Empty;
            if (string.IsNullOrWhiteSpace(trimmedName))
            {
                return BadRequest(new { message = "Department name cannot be empty." });
            }

            var department = await _context.Departments.FindAsync(id);
            if (department == null)
            {
                return NotFound(new { message = $"Department with ID {id} not found." });
            }

            var duplicateExists = await _context.Departments
                .AnyAsync(d => d.Id != id && d.Name.ToLower() == trimmedName.ToLower());
            if (duplicateExists)
            {
                return BadRequest(new { message = $"A department named '{trimmedName}' already exists." });
            }

            department.Name = trimmedName;
            await _context.SaveChangesAsync();

            return NoContent();
        }

        // DELETE: api/departments/{id}
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteDepartment(int id)
        {
            var department = await _context.Departments.FindAsync(id);
            if (department == null)
            {
                return NotFound(new { message = $"Department with ID {id} not found." });
            }

            try
            {
                _context.Departments.Remove(department);
                await _context.SaveChangesAsync();
                return NoContent();
            }
            catch (DbUpdateException)
            {
                return Conflict(new { message = "Unable to delete this department because employees are still assigned to it." });
            }
        }
    }
}
